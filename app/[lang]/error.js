"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import ErrorScreen from "../components/organisms/ErrorScreen";

export default function Error({ error, retry }) {
  const { lang } = useParams();
  useEffect(() => console.error(error), [error]);
  return <ErrorScreen lang={lang} onRetry={() => retry()} />;
}
