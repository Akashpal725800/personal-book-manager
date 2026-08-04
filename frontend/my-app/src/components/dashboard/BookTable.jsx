export default function BookTable({ books }) {
  return (
    <div className="rounded-xl bg-white shadow">

      <div className="border-b p-5">
        <h2 className="text-xl font-semibold">
          My Books
        </h2>
      </div>

      <div className="p-5">

        {books?.length === 0 ? (

          <p>No Books Found</p>

        ) : (

          <div className="space-y-4">

            {books?.map((book) => (

              <div
                key={book._id}
                className="flex items-center justify-between rounded-lg border p-4"
              >

                <div>

                  <h3 className="font-semibold">
                    {book.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {book.author}
                  </p>

                </div>

                <span className="rounded-full bg-slate-200 px-4 py-1 text-sm">
                  {book.status}
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}