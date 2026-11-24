/**
 * implement a wrapper around fetch calls to prevent us from
 * exceeding the rate limit for Google APIs. The limit is
 * 5 queries per minute, so we delay our call if we hit the
 * limit within that time frame
 */
const MINUTE = 1000 * 60;

export class ThrottledFetchJson {
  private lastInterval = 0;
  private callsThisInterval = 0;

  constructor(private callsPerMinute: number) {
    this.lastInterval = Date.now();
    this.callsThisInterval = 0;
  }

  private timeLeft() {
    let left = 0;
    const now = Date.now();

    if (this.lastInterval + MINUTE > now) {
      left = this.lastInterval + MINUTE - now;
    }

    console.log('throttler: secs left: ' + Math.floor(left / 1000));
    return left;
  }

  private underTheLimit() {
    // if we're under the call limit, cool
    if (this.callsThisInterval < this.callsPerMinute) {
      return true;
    }

    // we're at the call limit, see if we're
    // still within the minute interval
    return this.timeLeft() === 0;
  }

  private addToCallInterval() {
    if (this.timeLeft() === 0) {
      // reset the counter
      this.callsThisInterval = 1;
      this.lastInterval = Date.now();
      console.log('throttler: resetting counter');
    } else {
      // still within a minute, bump the counter
      this.callsThisInterval++;
      console.log(
        'throttler: ' + this.callsThisInterval + ' calls made this interval.',
      );
    }
  }

  private async wait(timeMs: number) {
    return new Promise((resolve) => setTimeout(resolve, timeMs));
  }

  async get(url: string, options: RequestInit) {
    if (this.underTheLimit()) {
      console.log('throttler: get proceeding');
      this.addToCallInterval();
      const result = await fetch(url, options);
      const json = (await result.json()) as unknown;
      return json;
    }

    console.log('throttler: get waiting');
    await this.wait(this.timeLeft());

    this.addToCallInterval();

    console.log('throttler: get proceeding after wait');

    const result = await fetch(url, options);
    const json = (await result.json()) as unknown;
    return json;
  }

  async post(url: string, data: BodyInit, headers: HeadersInit) {
    const options = {
      method: 'POST',
      url: url,
      body: JSON.stringify(data),
      headers: headers,
    };

    if (this.underTheLimit()) {
      console.log('throttler: post proceeding');

      this.addToCallInterval();

      const result = await fetch(url, options);
      const json = (await result.json()) as unknown;
      return json;
    }

    console.log('throttler: post waiting');
    await this.wait(this.timeLeft());

    this.addToCallInterval();

    console.log('throttler: post proceeding after wait');

    const result = await fetch(url, options);
    const json = (await result.json()) as unknown;
    return json;
  }
}
