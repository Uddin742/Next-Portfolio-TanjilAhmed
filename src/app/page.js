// app/page.js
import Front from "../components/landing/Front";
import MyStory from "../components/landing/MyStory";
import Glimpse from "../components/landing/Glimpse";
import Blogs from "../components/landing/Blogs";
import Conf from "../components/landing/Conf";
import Impact from "../components/landing/Impact";
import Collab from "../components/landing/Collab";

export default function HomePage() {
  return (
    <>
      <Front />
      <MyStory />
      <Glimpse />
      <Blogs />
      <Conf />
      <Impact />
      <Collab />
    </>
  );
}
