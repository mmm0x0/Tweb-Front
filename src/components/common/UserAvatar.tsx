interface UserAvatarProps {
  name: string
  tone: string
}

export function UserAvatar({ name, tone }: UserAvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <span className="user-avatar" style={{ background: tone }}>
      {initials}
    </span>
  )
}
