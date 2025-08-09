import Link from "next/link";


export default function Home() {
  return (
      <main className=" flex  justify-center h-screen ">
        <div className="text-center h-50 m-16 shadow-md p-16">
          <h1 className="text-center text-4xl font-bold  mb-6">به برنامه من خوش آمدید</h1>
          <Link
              href="/auth"
              className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-md hover:bg-indigo-100 transition duration-300"
          >
            ورود
          </Link>
        </div>
      </main>
  );
}
