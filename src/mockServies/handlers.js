import { http, HttpResponse } from "msw";

const handlers = [
  http.get("https://jsonplaceholder.typicode.com/users", () => {
    return HttpResponse.json([
      { name: "anil" },
      { name: "sam" },
      { name: "peter" },
      { name: "leo" },
    ]);
  }),
];

export { handlers };
