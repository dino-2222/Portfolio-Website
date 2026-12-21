import { NextResponse } from "next/server";
import { isAdminAuthenticated, isUsingDefaultPassword } from "@/lib/auth";
import { getStorageMode } from "@/lib/store";

export async function GET() {
  const authenticated = isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    usingDefaultPassword: isUsingDefaultPassword(),
    storageMode: getStorageMode(),
  });
}
