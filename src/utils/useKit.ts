export const useTextSelection = (dom, callbackFun) => {
  document.addEventListener('selectionchange', e => {
    console.log('selectionchange', window.getSelection().toString());
  });
};
