import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        priority
        className="size-24 rounded-full object-cover ring-4 ring-white shadow-md sm:size-28"
      />
      <h1 className="mt-4 text-xl font-bold text-stone-900 sm:text-2xl">{name}</h1>
      <p className="mt-1 text-sm text-stone-600 sm:text-base">{bio}</p>
    </header>
  );
}
