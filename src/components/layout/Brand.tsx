import {useId} from 'react';

export default function Brand(){
  const id=useId();
  return <span className="brand"><svg className="brand-mark" viewBox="0 0 60 48" width="47" height="42" aria-hidden="true"><defs><linearGradient id={id} x2="100%" y2="100%"><stop stopColor="var(--mark-stop-1)"/><stop offset=".43" stopColor="var(--mark-stop-2)"/><stop offset=".75" stopColor="var(--mark-stop-3)"/><stop offset="1" stopColor="var(--mark-stop-4)"/></linearGradient></defs><path fill={`url(#${id})`} d="M19 4h20l-4 8H22L12 35h16l-4 9H5a4 4 0 0 1-4-6L14 9q2-5 5-5Zm24 0h10L39 35h20l-4 9H25z"/></svg><span>Craft &amp; Code<br/>Labs</span></span>;
}
