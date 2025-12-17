export default function MainPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-80 text-center">
        <h1 className="text-2xl font-bold mb-6">Chat App</h1>

        <ul className="space-y-3">
          <li>
            <a
              href="/login"
              className="block w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Login
            </a>
          </li>

          <li>
            <a
              href="/otp"
              className="block w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Register (Request OTP)
            </a>
          </li>

          <li>
            <a
              href="/register"
              className="block w-full py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Register
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
