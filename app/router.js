import EmberRouter from '@embroider/router';
import config from 'ember-7-5-test-helpers-repro/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {});
