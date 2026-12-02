import { Context } from ".keystone/types";
import { sendRequestCall } from "../lib/mail";

export const requestCall = async (
  root: any,
  { name, phoneNumber }: { name: string; phoneNumber: string },
  context: Context,
) => {
  await sendRequestCall({ name, phoneNumber });

  return "Request Sent!";
};
