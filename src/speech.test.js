import assert from "node:assert/strict";
import test from "node:test";
import { getVoiceForLanguage } from "./speech.js";

test("prefers an exact Hindi voice and never chooses English for Hindi", () => {
  const englishVoice = { name: "English", lang: "en-IN" };
  const hindiVoice = { name: "Hindi", lang: "hi-IN" };

  assert.equal(
    getVoiceForLanguage([englishVoice, hindiVoice], "hi-IN"),
    hindiVoice
  );
  assert.equal(getVoiceForLanguage([englishVoice], "hi-IN"), undefined);
});

test("falls back to another voice of the same language", () => {
  const hindiVoice = { name: "Hindi India", lang: "hi" };
  assert.equal(getVoiceForLanguage([hindiVoice], "hi-IN"), hindiVoice);
});

test("selects an Indian English voice for English", () => {
  const englishVoice = { name: "Indian English", lang: "en-IN" };
  assert.equal(getVoiceForLanguage([englishVoice], "en-IN"), englishVoice);
});
