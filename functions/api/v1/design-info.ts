import { handleDesignInfo } from "../../../src/server/handlers";

export const onRequestGet = ({ request }: { request: Request }) =>
  handleDesignInfo(request);
