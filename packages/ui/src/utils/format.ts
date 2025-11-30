export const formatDuration = (duration: number): string => {
  if (!duration || isNaN(duration)) return '0:00'
  const minutes = Math.floor(duration / 60)
  const seconds = Math.floor(duration % 60)
    .toString()
    .padStart(2, '0')
  return `${minutes}:${seconds}`
}
