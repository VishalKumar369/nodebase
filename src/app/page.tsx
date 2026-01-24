import { Button } from "@/components/ui/button";
import { caller } from "@/trpc/server";

const Page = async() => {
  const users = await caller.getUsers();

  return <div className=" ">
    <Button variant="outline">{JSON.stringify(users)}</Button>
  </div>;
}
export default Page;