import mongoose from 'mongoose';
import Roster from '../../models/Roster.js';
import Duty from '../../models/Duty.js';
import AuditLog from '../../models/AuditLog.js';

export const persistImport = async ({ rosterDoc, duties, actorId }) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const [roster] = await Roster.create([rosterDoc], { session });

    await Duty.insertMany(duties, { session });

    await AuditLog.create(
      [
        {
          actorId,
          actorType: 'admin',
          action: 'ROSTER_UPLOAD',
          targetType: 'Roster',
          targetId: roster._id,
        },
      ],
      { session },
    );

    await session.commitTransaction();

    return roster;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};
