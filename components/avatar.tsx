import Image from 'next/image'

type Props = {
  name: string
  picture: string
}

const Avatar = ({ name, picture }: Props) => {
  return (
    <div className="flex items-center">
      <Image
        src={picture}
        width={36}
        height={36}
        className="rounded-full mr-3"
        alt={name}
      />
      <div className="text-base font-semibold">{name}</div>
    </div>
  )
}

export default Avatar
