import test from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { featureFactories } from '../scripts/feature-factories.mjs';

// Compile the real authored JSX and exercise each UI state without a DOM or keys.
const wrapper = (await featureFactories()).get('@huaban/workspace-chooser');
const mod = { exports: {} }; runInNewContext(`(${wrapper})(module,module.exports)`, { module: mod });
const render = mod.exports.WorkspaceChooser;
const theme = { h: (type, props, ...children) => ({type,props:props || {},children}), Background:'background',Icon:'icon',Button:'button',icons:{folder:'directory',files:{'.png':'image'}} };
function nodes(node, type) {
  if (!node || typeof node !== 'object') return [];
  const nested = (Array.isArray(node) ? node : node.children).flatMap(child => nodes(child,type));
  return node.type === type ? [node,...nested] : nested;
}
test('workspace chooser displays controls for the correct permission state', () => {
  const callbacks = {onChoose(){},onReauthorize(){},onRetry(){}};
  for (const [state, expected] of [
    [{status:'checking'},[]], [{status:'loading'},[]],
    [{status:'unselected'},[callbacks.onChoose]],
    [{status:'permission-required'},[callbacks.onReauthorize]],
    [{status:'failed',serverMode:true},[callbacks.onRetry,callbacks.onRetry]],
    [{status:'failed'},[callbacks.onChoose,callbacks.onRetry]],
  ]) {
    const result=render({state,...callbacks},theme);
    assert.deepEqual(nodes(result,'button').map(button=>button.props.onClick),expected);
  }
});
