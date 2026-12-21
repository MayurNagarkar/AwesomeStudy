// Same as Context API

We create a **QueryClient** instance which will be used to store data.

Then we pass that **QueryClient** client into **QueryClientProvider** so it is available to all child components.

Any nested component can use hooks like **useQuery** to access that client, fetch data, and read/write cached query results.

