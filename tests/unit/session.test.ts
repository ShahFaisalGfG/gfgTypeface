import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeBrowser } from 'wxt/testing/fake-browser';
import { createPlan } from '../../src/engine/plan';
import { DEFAULT_GLOBAL, DEFAULT_PROFILE, type LanguageFont } from '../../src/lib/settings';
import { StorageBusyError, StorageQuotaError, importSettings, saveSite } from '../../src/lib/storage';
import { SettingsSession } from '../../src/ui/settings-session';

const sync = fakeBrowser.storage.sync;

beforeEach(() => {
  vi.restoreAllMocks();
  fakeBrowser.reset();
});

describe('SettingsSession', () => {
  it('keeps a change that could not be saved and tries it again', async () => {
    const onError = vi.fn();
    const onSaved = vi.fn();
    const session = new SettingsSession('example.com', { ...DEFAULT_GLOBAL }, {}, { onChange: () => undefined, onError, onSaved });
    vi.spyOn(sync, 'set').mockRejectedValueOnce(new Error('Resource::kQuotaBytes quota exceeded'));
    session.actions(async () => []).setField('size', 120);
    await session.flush();
    expect(onError).toHaveBeenCalledWith(expect.any(StorageQuotaError));
    expect(onSaved).not.toHaveBeenCalled();

    // What another page stored must not replace the change.
    session.replace({ ...DEFAULT_GLOBAL }, {});
    expect(session.siteSettings).toEqual({ size: 120 });
    await session.flush();
    expect(onSaved).toHaveBeenCalledOnce();
    expect(await sync.get(null)).toEqual({ 'site:example.com': { size: 120 } });
  });
});

describe('storage', () => {
  it('tells too many changes from a full storage', async () => {
    vi.spyOn(sync, 'set').mockRejectedValueOnce(new Error('This request exceeds the MAX_WRITE_OPERATIONS_PER_MINUTE quota.'));
    await expect(saveSite('example.com', { size: 120 })).rejects.toBeInstanceOf(StorageBusyError);
  });

  it('puts the settings back when an import cannot be stored', async () => {
    await sync.set({ 'site:example.com': { size: 120 } });
    vi.spyOn(sync, 'set').mockRejectedValueOnce(new Error('MAX_ITEMS quota exceeded'));
    await expect(importSettings({ app: 'gfg-typeface', global: {}, sites: {} })).rejects.toBeInstanceOf(StorageQuotaError);
    expect(await sync.get(null)).toEqual({ 'site:example.com': { size: 120 } });
  });
});

describe('language detection in the plan', () => {
  const font = (family: string): LanguageFont => ({ family, faces: [], size: 100 });

  it('looks at paragraphs when two languages share their letters', () => {
    const detects = (...ids: string[]) =>
      createPlan({ ...DEFAULT_PROFILE, languages: Object.fromEntries(ids.map((id) => [id, font(id)])) }).detectLang;
    expect(detects('zh', 'ja')).toBe(true);
    expect(detects('ur', 'ar')).toBe(true);
    expect(detects('ur', 'zh')).toBe(false);
  });
});
