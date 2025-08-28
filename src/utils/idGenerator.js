let eventCounter = 1000;
let bookinCounter = 1000;

const generatedEventId = () => Evt-${eventCounter++};
const generatedBookingId = () => BK-${bookinCounter++};

module.exports = {generatedEventId, generatedBookingId};