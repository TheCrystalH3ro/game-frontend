import { environment } from "../../../environments/environment";

export function buildUrl(path: string) : string
{
  return `${environment.apiUrl}${path}`;
}
