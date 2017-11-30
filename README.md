# calendar-picker

This README outlines the details of collaborating on this Ember addon.

## Installation

* `git clone <repository-url>` this repository
* `cd calendar-picker`
* `yarn install`

## Todo:

- [x] single date pick
- [x] picker independent
- [x] single ranged calendar pick
- [x] multiple ranged calendar pick
  - [x] same day range pick
  - [x] minimum range
- [x] computed min/max dates
  - [x] selected output
  - [x] optionally auto update after first apply
  - [x] readonly
- [x] special days
  - [x] array of {typeName, typeClass, evalFunction, isDisabled}
- [x] modular design
  - [x] input box
- [x] mobile support
  - [x] Portrait and Landscape support
  - [x] Low res display support
- [x] Reset Dates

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
