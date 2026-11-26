import { Context } from ".keystone/types";
import { sendCooperationRequest, sendRequestCall } from "../lib/mail";

export interface RequestInput {
  email: string;
  company: string;
  message: string;
  phoneNumber: string | null;
}

export const requestForCooperation = async (
  root: any,
  { requestInput }: { requestInput: RequestInput },
  context: Context,
) => {
  await sendCooperationRequest({ requestInput });

  return "Request Sent!";
};
