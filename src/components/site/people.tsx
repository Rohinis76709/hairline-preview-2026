import Image from "next/image"
import { COLLEGES, type TeamCard } from "@/data/company"

/** Partner colleges as a ruled list (students and colleges pages). */
export function CollegeList() {
  return (
    <ul
      className="m-0 grid list-none gap-x-10 border-t border-ls-line p-0"
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}
    >
      {COLLEGES.map((college) => (
        <li key={college.name} className="flex items-center gap-3.5 border-b border-ls-line py-4">
          <Image
            src={college.logo}
            alt={`${college.name} logo`}
            width={48}
            height={48}
            className="h-12 w-12 flex-none rounded-full bg-white object-contain"
          />
          <span className="flex flex-col">
            <span className="text-lg font-medium text-ls-ink">{college.name}</span>
            <span className="text-[15px]">Partner institution · {college.place}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** The smaller inline version under the home page's programs. */
export function CollegeInline() {
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
      <span className="text-[15px] text-ls-slate">Partner colleges</span>
      <ul className="m-0 flex list-none flex-wrap gap-x-10 gap-y-4 p-0">
        {COLLEGES.map((college) => (
          <li key={college.name} className="flex items-center gap-3">
            <Image
              src={college.logo}
              alt={`${college.name} logo`}
              width={40}
              height={40}
              className="h-10 w-10 flex-none rounded-full bg-white object-contain"
            />
            <span className="flex flex-col">
              <span className="text-[15px] font-medium text-ls-ink">{college.name}</span>
              <span className="text-[13px] text-ls-slate">{college.place}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Square portraits with name and role; a person without a photo gets their initial. */
export function TeamGrid({ people }: { people: TeamCard[] }) {
  return (
    <ul
      className="m-0 grid list-none gap-x-5 gap-y-9 p-0"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(200px, 100%), 1fr))" }}
    >
      {people.map((person) => (
        <li key={person.name} className="flex flex-col gap-2.5">
          {person.image ? (
            <div className="relative aspect-[4/5] overflow-hidden border border-ls-line bg-ls-surface">
              <Image
                src={person.image}
                alt={person.name}
                fill
                sizes="(min-width: 1024px) 200px, 45vw"
                className="object-cover grayscale transition duration-500 hover:grayscale-0"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label={`Photo placeholder: ${person.name}`}
              className="flex aspect-[4/5] items-center justify-center border border-ls-line bg-ls-surface text-[56px] font-medium text-ls-slate"
            >
              {person.name.charAt(0)}
            </div>
          )}
          <span className="text-lg font-medium text-ls-ink">{person.name}</span>
          <span className="-mt-1.5 text-[15px]">{person.role}</span>
        </li>
      ))}
    </ul>
  )
}
