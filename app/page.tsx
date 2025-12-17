import Link from "next/link";

const HomePage = () => {
  return (
    <div>
      <h1 className="text-lg">Welcome to The Road to Next App!</h1>
      <Link href="/tickets" className="text-blue-500 underline">
        Go to Tickets
      </Link>
    </div>
  );
};

export default HomePage;
