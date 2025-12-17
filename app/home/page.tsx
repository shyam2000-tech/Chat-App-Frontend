export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-96 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome 👋
        </h1>

        <p className="text-gray-600 text-lg">
          You are successfully logged in.
        </p>

        <div className="mt-6 h-1 w-20 bg-blue-600 mx-auto rounded"></div>
      </div>
    </div>
  );
}
