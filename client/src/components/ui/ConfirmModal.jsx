import { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import Input from './Input';

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = false,
  matchText,
  onConfirm,
  onClose,
  loading = false,
}) {
  const [typed, setTyped] = useState('');
  const blocked = matchText && typed.trim() !== matchText;
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="mt-2 text-sm text-muted">{message}</p>
      {matchText && (
        <div className="mt-4">
          <Input
            label={`Type “${matchText}” to confirm`}
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
          />
        </div>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant={danger ? 'danger' : 'primary'}
          disabled={blocked}
          loading={loading}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
