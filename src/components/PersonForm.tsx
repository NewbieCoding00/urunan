import type { FormEvent } from "react";
import { useState } from "react";

type PersonFormProps = {
  onAdd: (name: string) => void;
};

export function PersonForm({ onAdd }: PersonFormProps) {
  const [name, setName] = useState("");
  const isInputEmpty = name.trim() === "";


  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the page reload
    onAdd(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button disabled={isInputEmpty}>Add</button>
    </form>
  );
}
