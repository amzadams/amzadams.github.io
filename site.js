// Draft view: open any page with ?drafts at the end of the URL
// (for example amzadams.github.io/?drafts) to see your own notes and
// unfinished items. Visitors never see them. The setting is remembered
// for the browser tab until you visit a page with ?nodrafts.
(function () {
  var q = window.location.search;
  var on = false;
  try {
    if (q.indexOf('nodrafts') !== -1) sessionStorage.removeItem('drafts');
    else if (q.indexOf('drafts') !== -1) sessionStorage.setItem('drafts', '1');
    on = sessionStorage.getItem('drafts') === '1';
  } catch (e) {
    on = q.indexOf('drafts') !== -1 && q.indexOf('nodrafts') === -1;
  }
  if (on) document.documentElement.classList.add('show-drafts');
})();
