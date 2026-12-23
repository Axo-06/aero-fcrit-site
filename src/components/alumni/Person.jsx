import { batchLine, jobLine } from "../../lib/alumni.js";
import { SmartImage } from "../ui/SmartImage.jsx";

/** Photo (if any), name, where they are now and their batch. */
export default function Person({ person }) {
  return (
    <figcaption className="flex items-center gap-4">
      {person.photo && (
        <span className="w-14 shrink-0 overflow-hidden rounded-full">
          <SmartImage src={person.photo} alt="" width={112} height={112} single showPath={false} />
        </span>
      )}
      <span>
        <span className="block text-ink">{person.name}</span>
        {jobLine(person) && <span className="block text-sm text-inkdim">{jobLine(person)}</span>}
        <span className="label mt-1 block text-linecyan">{batchLine(person)}</span>
      </span>
    </figcaption>
  );
}
