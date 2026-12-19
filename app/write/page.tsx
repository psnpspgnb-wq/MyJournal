import { WriteForm } from "../components/WriteForm";
import { localDateString } from "../data";

export default function WritePage() {
  return <WriteForm initialDate={localDateString()} />;
}
