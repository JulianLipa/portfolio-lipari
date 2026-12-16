"use client";

import { useParams } from "next/navigation";
import ErrorScreen from "../components/organisms/ErrorScreen";

export default function NotFound() {
  const { lang } = useParams();
  return <ErrorScreen lang={lang} notFound />;
}
