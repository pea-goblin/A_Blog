
import { DateTime } from 'luxon';

const convertPsqlStringToDateUTC = (psqlTimestamp) => {
    const utcDateTime = DateTime.fromISO(psqlTimestamp, { zone: 'utc' });


    const utcPlus7DateTime = utcDateTime.setZone('Asia/Ho_Chi_Minh');

    const formattedString = utcPlus7DateTime.toFormat('yyyy-MM-dd HH:mm:ss');

    return formattedString;

};

export default convertPsqlStringToDateUTC;