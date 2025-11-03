import { Title } from "./Title";
import { Introduction } from "./Introduction";

export function Headline() {
  <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
    <Title />
    <Introduction />
  </div>;
}
