import { Header } from "@/component/Header";
import { Input } from "@/component/input";
import { List } from "@/component/list";

export default function Home() {
  return (
    <div className="w-screen min-h-screen  bg-[#f0eaea] flex justify-center items-center">
      <div>
        <Header />
        <Input />
      </div>
    </div>
  );
}
