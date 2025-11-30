#!/usr/bin/env node
import chokidar from 'chokidar'
import fs from 'fs'
import { blue, dim, green, red, yellow } from 'kolorist'
import path from 'path'

const CWD = process.cwd()
const PACKAGE_JSON_PATH = path.join(CWD, 'package.json')
const SRC_DIR = path.join(CWD, 'src')
const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx'])

// Logger with colored tags
const log = {
  info: (msg: string) => console.log(blue(`[sync-exports] `) + msg),
  success: (msg: string) => console.log(green(`[sync-exports] `) + msg),
  warn: (msg: string) => console.log(yellow(`[sync-exports] `) + msg),
  error: (msg: string) => console.error(red(`[sync-exports] `) + msg),
  watcher: (msg: string) => console.log(dim(`[watcher] `) + msg),
  changes: (msg: string) => console.log(dim(`[changes] `) + msg),
}

function getAllFiles(dir: string, allFiles: string[] = []): string[] {
  if (!fs.existsSync(dir)) return allFiles

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      getAllFiles(fullPath, allFiles)
    } else {
      const ext = path.extname(entry.name)
      if (EXTENSIONS.has(ext)) {
        allFiles.push(fullPath)
      }
    }
  }
  return allFiles
}

function generateExportKey(dir: string, name: string): string {
  const cleanDir = dir.replace(/\/?common\/?/g, '')

  if (name === 'index') {
    return `./${cleanDir}`
  }

  return `./${path.posix.join(cleanDir, name)}`
}

/**
 * Compare old and new exports to generate detailed change logs
 */
function logExportChanges(
  oldExports: Record<string, string>,
  newExports: Record<string, string>
) {
  // Find added exports
  const added = Object.entries(newExports).filter(([key]) => !oldExports[key])
  if (added.length > 0) {
    log.changes(green('Added exports:'))
    added.forEach(([key, value]) => {
      log.changes(green(`  + ${key}: ${value}`))
    })
  }

  // Find removed exports
  const removed = Object.entries(oldExports).filter(([key]) => !newExports[key])
  if (removed.length > 0) {
    log.changes(red('Removed exports:'))
    removed.forEach(([key, value]) => {
      log.changes(red(`  - ${key}: ${value}`))
    })
  }

  // Find modified exports
  const modified = Object.entries(newExports).filter(
    ([key, value]) => oldExports[key] && oldExports[key] !== value
  )
  if (modified.length > 0) {
    log.changes(yellow('Modified exports:'))
    modified.forEach(([key, value]) => {
      log.changes(yellow(`  ~ ${key}:`))
      log.changes(yellow(`    from: ${oldExports[key]}`))
      log.changes(yellow(`    to:   ${value}`))
    })
  }

  // Log summary
  if (added.length || removed.length || modified.length) {
    log.changes(
      blue(
        `\nSummary: ${added.length} added, ${removed.length} removed, ${modified.length} modified`
      )
    )
  }
}

function syncExports() {
  if (!fs.existsSync(PACKAGE_JSON_PATH)) {
    log.error(`package.json not found: ${PACKAGE_JSON_PATH}`)
    return
  }

  const pkgStr = fs.readFileSync(PACKAGE_JSON_PATH, 'utf8')
  const pkgJson = JSON.parse(pkgStr)
  const oldExports = pkgJson.exports || {}
  const newExports: Record<string, string> = {}

  const allMatchedFiles = getAllFiles(SRC_DIR)

  for (const filePath of allMatchedFiles) {
    const relPath = path.relative(SRC_DIR, filePath)
    const { dir, name } = path.parse(relPath)
    const exportKey = generateExportKey(dir, name)
    const exportValue = `./src/${relPath.replace(/\\/g, '/')}`
    newExports[exportKey] = exportValue
  }

  if (JSON.stringify(newExports) !== JSON.stringify(oldExports)) {
    log.info('Changes detected, updating package.json...')
    // Log detailed changes
    logExportChanges(oldExports, newExports)

    pkgJson.exports = newExports
    fs.writeFileSync(
      PACKAGE_JSON_PATH,
      JSON.stringify(pkgJson, null, 2) + '\n',
      'utf8'
    )
    log.success('package.json updated successfully')
  } else {
    log.info('No changes in exports.')
  }
}

function main() {
  log.info('Starting initial sync...')
  syncExports()

  const watcher = chokidar.watch(SRC_DIR, {
    ignored: /(^|[\/\\])\./,
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: {
      stabilityThreshold: 300,
      pollInterval: 100,
    },
    depth: undefined,
  })

  watcher
    .on('add', (path) => {
      log.watcher(`File ${blue(path)} has been added`)
      syncExports()
    })
    .on('unlink', (path) => {
      log.watcher(`File ${red(path)} has been removed`)
      syncExports()
    })
    .on('change', (path) => {
      log.watcher(`File ${yellow(path)} has been changed`)
      syncExports()
    })
    .on('ready', () => {
      log.success('Initial scan complete. Ready for changes.')
    })
    .on('error', (error) => {
      log.error(`Error happened: ${error}`)
    })

  process.on('SIGINT', () => {
    watcher.close().then(() => {
      log.info('Closed watcher and exiting.')
      process.exit(0)
    })
  })
}

main()
