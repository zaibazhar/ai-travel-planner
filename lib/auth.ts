import { getServerSession } from "next-auth";
import { authOptions } from "../pages/api/auth/[...nextauth]";

export function getSession(req: any, res: any) {
  return getServerSession(req, res, authOptions);
}
