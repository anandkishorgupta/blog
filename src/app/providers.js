"use client";

import { Provider } from "react-redux";
import { store } from "@/store/store";

// Wraps the app with the Redux store
export default function Providers({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
