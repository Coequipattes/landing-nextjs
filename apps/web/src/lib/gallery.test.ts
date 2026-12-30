// @vitest-environment node
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { encodePhoto, InvalidImageError } from "./gallery";

describe("encodePhoto", () => {
  it("redresse une photo prise à la verticale", async () => {
    const photo = await sharp({
      create: { width: 400, height: 200, channels: 3, background: "red" },
    })
      .withMetadata({ orientation: 6 })
      .jpeg()
      .toBuffer();

    const { width, height } = await sharp(await encodePhoto(photo)).metadata();
    expect({ width, height }).toEqual({ width: 200, height: 400 });
  });

  it("refuse un fichier qui n'est pas une image", async () => {
    await expect(encodePhoto(Buffer.from("texte"))).rejects.toThrow(
      InvalidImageError,
    );
  });
});
