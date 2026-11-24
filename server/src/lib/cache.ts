export class Cache<T> {
  cacheObj: T | undefined = undefined;
  cacheTime = 0;

  constructor(private readonly cacheInterval: number) {}

  get(): T | undefined {
    if (this.cacheObj) {
      const now = new Date();

      if (now.getTime() >= this.cacheTime + this.cacheInterval) {
        console.log('Cache: expired, resetting device list');
        this.cacheObj = undefined;
      } else {
        console.log('Cache: hit');
      }
    } else {
      console.log('Cache: no cache item set.');
    }

    return this.cacheObj;
  }

  put(obj: T) {
    const now = new Date();

    console.log('Cache: setting cache item at ' + now.getTime());

    this.cacheObj = obj;
    this.cacheTime = now.getTime();
    return this.cacheObj;
  }
}
