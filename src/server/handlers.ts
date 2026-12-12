import { ImageResponse } from "workers-og";
import { DEFAULT_VALUES } from "./constants";
import {
  importLgtmDataModule,
  getSearchParams,
  handleMissingTheme,
  handleError,
  validateInputData,
  handleValidationError,
} from "./utils";

/** GET /api/v1/lgtm-images */
export async function handleLgtmImages(request: Request): Promise<Response> {
  const cache = await caches.open("lgtm-images");
  const cacheKey = new Request(request.url);

  let response = await cache.match(cacheKey);
  if (response) {
    return response;
  }

  const { theme, text, emoji, color } = getSearchParams(request);

  const inputData = {
    emoji: emoji || DEFAULT_VALUES.emoji,
    text: text || DEFAULT_VALUES.text,
    color: color || DEFAULT_VALUES.color,
  };

  // テーマが入力されなかった場合
  if (!theme) {
    return await handleMissingTheme(inputData);
  }

  const validationResult = await validateInputData(inputData);
  if (!validationResult.success) {
    return await handleValidationError(inputData);
  }

  try {
    const getLgtmData = await importLgtmDataModule(theme);
    const { element, options } = await getLgtmData(inputData);
    response = new ImageResponse(element, {
      ...options,
      status: 200,
      headers: {
        "CDN-Cache-Control": "public, max-age=31536000, immutable",
      },
    });

    await cache.put(cacheKey, response.clone());

    return response;
  } catch (error: unknown) {
    return await handleError(error, theme, inputData);
  }
}

/** GET /api/v1/design-info */
export async function handleDesignInfo(request: Request): Promise<Response> {
  const theme = new URL(request.url).searchParams.get("theme");

  if (!theme) {
    return Response.json(null, { status: 400 });
  }

  const inputData = {
    emoji: "",
    text: "",
    color: "",
  };

  try {
    const getLgtmData = await importLgtmDataModule(theme);
    const { designInfo } = await getLgtmData(inputData);
    return Response.json(designInfo, { status: 200 });
  } catch (_) {
    return Response.json(null, { status: 400 });
  }
}
