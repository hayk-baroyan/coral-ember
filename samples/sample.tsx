import React, { useState } from "react";

type Props = { title: string; count?: number };

export function Counter({ title, count = 0 }: Props) {
  const [value, setValue] = useState(count);

  return (
    <section className="counter" data-active={value > 0}>
      <h2>{title}</h2>
      <Button onClick={() => setValue((v) => v + 1)} disabled={false}>
        Clicked {value} times
      </Button>
    </section>
  );
}

const Button = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" {...props} />
);
