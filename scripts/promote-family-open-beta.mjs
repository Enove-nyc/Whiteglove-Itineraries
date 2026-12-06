import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const packageName = 'com.whitegloveitineraries.family';
const report = JSON.parse(readFileSync('release-verification.json', 'utf8'));
assert.equal(report.applicationId, packageName);
assert.equal(report.minSdkVersion, 24);
assert.equal(report.targetSdkVersion, 36);
assert.ok(Number.isSafeInteger(report.versionCode) && report.versionCode > 0);
const version = String(report.versionCode);
const token = process.env.PLAY_ACCESS_TOKEN;
assert.ok(token, 'Google Play publishing identity is required');
const endpoint = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/' + packageName + '/edits';

async function request(path, method = 'GET', body) {
  const response = await fetch(endpoint + path, {
    method,
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });
  const result = await response.text();
  if (!response.ok) throw new Error(method + ' ' + path + ' (' + response.status + '): ' + result);
  return result ? JSON.parse(result) : null;
}

const { id } = await request('', 'POST', {});
const edit = '/' + encodeURIComponent(id);
let committed = false;
try {
  const { tracks = [] } = await request(edit + '/tracks');
  const isVerifiedRelease = release => release.status === 'completed' && release.versionCodes?.includes(version);
  const internal = tracks.find(track => ['internal', 'qa'].includes(track.track));
  assert.ok(internal?.releases?.some(isVerifiedRelease), 'The verified build must be on the internal track before promotion');
  const open = tracks.find(track => track.track === 'beta');
  assert.ok(open, 'Play did not return the Open testing (beta) track');
  if (open.releases?.some(isVerifiedRelease)) {
    console.log('Version ' + version + ' is already recorded on the Open testing track.');
  } else {
    assert.ok(!open.releases?.length, 'Open testing already has a release. Review it in Play Console before replacing it.');
    await request(edit + '/tracks/beta', 'PUT', {
      track: 'beta',
      releases: [{
        name: 'White Glove family travel beta',
        status: 'completed',
        versionCodes: [version],
        releaseNotes: [{ language: 'en-US', text: 'Try the family trip companion for shared itineraries, trip chat, updates, and travel documents.' }],
      }],
    });
    await request(edit + ':validate', 'POST');
    await request(edit + ':commit', 'POST');
    committed = true;
    console.log('Submitted version ' + version + ' to Google Play Open testing. Check Play review and availability separately.');
  }
} finally {
  if (!committed) {
    try { await request(edit, 'DELETE'); } catch (error) { console.warn(error.message); }
  }
}
