# calendar-picker

This README outlines the details of collaborating on this Ember addon.

## Installation

* `git clone <repository-url>` this repository
* `cd calendar-picker`
* `yarn install`

## Todo:

[] single calendar
[] single date pick
[X] ranged date pick
  [X] same day range pick
  [X] minimum range
[X] computed min/max dates
[X] selected output
  [X] optionally auto update after first apply
  [X] readonly
[]X special days
  [X] array of {typeName, typeClass, evalFunction, isDisabled}
[X] modular design
  [X] input box
  [] basic dropdown
  [] calendar(s)
[] mobile support

## Running

* `ember serve`
* Visit your app at [http://localhost:4200](http://localhost:4200).

## Running Tests

* `yarn test` (Runs `ember try:each` to test your addon against multiple Ember versions)
* `ember test`
* `ember test --server`

## Building

* `ember build`

For more information on using ember-cli, visit [https://ember-cli.com/](https://ember-cli.com/).
