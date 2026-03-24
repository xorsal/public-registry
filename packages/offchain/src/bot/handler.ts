let lastKnownValue: bigint | null = null;

/**
 * Handle a registry event from polling.
 * Replace this with your own logic.
 */
export async function handleRegistryEvent(currentValue: bigint): Promise<void> {
  if (lastKnownValue === null) {
    console.log(`Initial value: ${currentValue}`);
  } else if (currentValue !== lastKnownValue) {
    console.log(`Value changed: ${lastKnownValue} -> ${currentValue}`);
  }

  lastKnownValue = currentValue;
}
