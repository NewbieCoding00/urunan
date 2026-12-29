export type Person = {
  id: string;
  name: string;
};

// And about one item?
export type Item = {
  id: string;
  name: string;
  personIds: string[];
  price: number;
};
