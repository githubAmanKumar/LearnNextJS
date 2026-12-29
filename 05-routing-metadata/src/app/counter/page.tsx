import Counter from "./counter";

export const metadata = {
  // title: "Counter",
  title: {
    absolute:"Counter",
  },
};

export default function page() {
  return (
    <>
    <Counter />
    </>
  );
}
