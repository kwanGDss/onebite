import SearchbarLayout from "@/components/searchbar-layout";
import { ReactNode } from "react";
import style from "./index.module.css";

export default function Home() {
  return (
    <div>
      <h1 className={style.title}>인덱스 페이지입니다.</h1>
    </div>
  );
}

Home.getLayout = (page: ReactNode) => {
  return <SearchbarLayout>{page}</SearchbarLayout>;
};
