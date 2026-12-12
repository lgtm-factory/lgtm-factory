import { handleLgtmImages } from "../../../src/server/handlers";

export const onRequestGet = ({ request }: { request: Request }) =>
  handleLgtmImages(request);
