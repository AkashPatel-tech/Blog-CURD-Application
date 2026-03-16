import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-4xl font-bold mb-4">Welcome to Blog CRUD App</h1>
      <p className="mb-6">Your Ideas, Your Blogs, Your Platform</p>
      <Link href="/blogs" className="bg-blue-600 text-white px-4 py-2 rounded">
        View Blogs
      </Link>
    </div>
  );
}
