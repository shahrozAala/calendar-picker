import Controller from "@ember/controller";
import { tracked } from "@glimmer/tracking";
import { action } from "@ember/object";
import moment from "moment";

export default class ApplicationController extends Controller {
  @tracked from = moment().add(7, "days");
  @tracked to = moment().add(10, "days");

  minDate = moment();
  maxDate = moment().add(1, "year");

  get disabledRanges() {
    let fromDate = moment().add(5, "days");
    let toDate = fromDate.clone().add(3, "days");
    let disabledRange = moment().range(fromDate, toDate);
    return [disabledRange];
  }

  get specialRanges() {
    let fromDate = moment().add(20, "days");
    let toDate = fromDate.clone().add(4, "days");
    let rentedRange = moment().range(fromDate, toDate);

    return [
      {
        id: fromDate.format("YYYY-MM-DD"),
        range: rentedRange,
        name: "Booking",
        class: "booked-day",
        isDisabled: true,
        canSameDayPickStart: true,
        canSameDayPickEnd: true
      }
    ];
  }

  @action
  setDate(from, to) {
    this.from = from ? moment(from) : null;
    this.to = to ? moment(to) : null;
  }
}
