/* fitco-link: Jonathan's own short link.  https://fitco.jsho27.workers.dev  →  his Muse services page.
   To point it somewhere else later, change DESTINATION below and commit; Cloudflare redeploys by itself.
   The address itself never changes and never expires. */
const DESTINATION = 'https://muse.ai/s/fitco-by-jbs-services-xva6xpxlxrxoxitwr/a3_xNOeTjCWtNvHeUywtyq8jWETin8qs_ROqclnz4Ck';

export default {
  fetch() {
    // 302 (not 301) so phones and browsers never remember an old destination after you change it.
    return new Response(null, { status: 302, headers: { Location: DESTINATION, 'Cache-Control': 'no-store' } });
  }
};
