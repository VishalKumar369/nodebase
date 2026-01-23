import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";

const Page = async() => {
  const users = await prisma.user.findMany();

  return <div className=" ">
    <Button variant="outline">{JSON.stringify(users)}</Button>
  </div>;
}
export default Page;