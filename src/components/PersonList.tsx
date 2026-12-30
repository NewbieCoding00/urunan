import type { Person } from "../types";

type PersonListProps = {
  people: Person[];
};

export function PersonList({ people }: PersonListProps) {
  return (
    <section>
      <h2>List</h2>
      {people.length === 0 ? (
        <p>No people yet.</p>
      ) : (
          <ul>
            {people.map((person) => (
              <li key={person.id}>{person.name}</li>
            ))}
          </ul>
      )}
    </section>
  );
}
