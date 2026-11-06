"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";

export type CapsuleOption = {
  value: string;
  label: string;
  href?: string;
};

type SlidingCapsuleProps = {
  options: readonly CapsuleOption[];
  value: string | null;
  onChange?: (value: string) => void;
  className: string;
  label: string;
  navigation?: boolean;
};

type Gesture = {
  pointerId: number;
  startValue: string;
  startX: number;
  startY: number;
  didDrag: boolean;
};

export default function SlidingCapsule({
  options,
  value,
  onChange,
  className,
  label,
  navigation = false,
}: SlidingCapsuleProps) {
  const router = useRouter();
  const capsuleRef = useRef<HTMLElement>(null);
  const optionRefs = useRef(new Map<string, HTMLElement>());
  const gestureRef = useRef<Gesture | null>(null);
  const suppressClickRef = useRef(false);
  const [previewValue, setPreviewValue] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; width: number } | null>(null);
  const displayedValue = previewValue ?? value;

  const placeIndicator = useCallback(() => {
    const capsule = capsuleRef.current;
    const selected = displayedValue ? optionRefs.current.get(displayedValue) : undefined;
    if (!capsule || !selected) return;

    const capsuleBounds = capsule.getBoundingClientRect();
    const selectedBounds = selected.getBoundingClientRect();
    setIndicator({
      x: selectedBounds.left - capsuleBounds.left + capsule.scrollLeft - capsule.clientLeft,
      width: selectedBounds.width,
    });
  }, [displayedValue]);

  useLayoutEffect(() => {
    setPreviewValue(null);
  }, [value]);

  useLayoutEffect(() => {
    const capsule = capsuleRef.current;
    if (!capsule) return;

    placeIndicator();
    const resizeObserver = new ResizeObserver(placeIndicator);
    resizeObserver.observe(capsule);
    optionRefs.current.forEach((element) => resizeObserver.observe(element));
    capsule.addEventListener("scroll", placeIndicator, { passive: true });
    window.addEventListener("resize", placeIndicator);

    return () => {
      resizeObserver.disconnect();
      capsule.removeEventListener("scroll", placeIndicator);
      window.removeEventListener("resize", placeIndicator);
    };
  }, [placeIndicator, options]);

  const optionAtPoint = (x: number, y: number) => {
    const element = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-capsule-value]");
    const nextValue = element?.dataset.capsuleValue;
    return options.find((option) => option.value === nextValue);
  };

  const selectValue = (selectedValue: string) => {
    const option = options.find((item) => item.value === selectedValue);
    if (!option) return;
    setPreviewValue(null);
    if (option.href) {
      setPreviewValue(option.value);
      router.push(option.href);
    } else {
      setPreviewValue(null);
      onChange?.(option.value);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const option = optionAtPoint(event.clientX, event.clientY);
    if (!option) return;

    gestureRef.current = {
      pointerId: event.pointerId,
      startValue: option.value,
      startX: event.clientX,
      startY: event.clientY,
      didDrag: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    if (!gesture.didDrag && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
      gesture.didDrag = true;
      setIsDragging(true);
      setPreviewValue(gesture.startValue);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!gesture.didDrag) return;

    const capsule = capsuleRef.current;
    if (capsule && capsule.scrollWidth > capsule.clientWidth) {
      const bounds = capsule.getBoundingClientRect();
      if (event.clientX > bounds.right - 18) capsule.scrollLeft += 10;
      else if (event.clientX < bounds.left + 18) capsule.scrollLeft -= 10;
    }

    const option = optionAtPoint(event.clientX, event.clientY);
    if (option) setPreviewValue(option.value);
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      gestureRef.current = null;
      setIsDragging(false);
      setPreviewValue(null);
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      return;
    }

    if (!gesture.didDrag) {
      gestureRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      return;
    }

    const option = optionAtPoint(event.clientX, event.clientY);
    const selectedValue = option?.value ?? previewValue ?? gesture.startValue;
    gestureRef.current = null;
    setIsDragging(false);
    suppressClickRef.current = true;
    window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    selectValue(selectedValue);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLElement>) => {
    if (gestureRef.current?.pointerId !== event.pointerId) return;
    gestureRef.current = null;
    setIsDragging(false);
    setPreviewValue(null);
  };

  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const indicatorStyle = indicator
    ? ({
        "--capsule-indicator-x": `${indicator.x}px`,
        "--capsule-indicator-width": `${indicator.width}px`,
    } as CSSProperties)
    : undefined;

  const capsuleProps = {
    className: `sliding-capsule ${className}${indicator ? " has-indicator" : ""}${isDragging ? " is-dragging" : ""}`,
    "aria-label": label,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerCancel: handlePointerCancel,
    onClickCapture: handleClickCapture,
    style: indicatorStyle,
  };

  const capsuleContents = (
    <>
      <span className="sliding-capsule-indicator" aria-hidden="true" />
      {options.map((option) => {
        const selected = displayedValue === option.value;
        const commonProps = {
          className: "sliding-capsule-option",
          "data-capsule-value": option.value,
          ref: (element: HTMLElement | null) => {
            if (element) optionRefs.current.set(option.value, element);
            else optionRefs.current.delete(option.value);
          },
        };

        return option.href ? (
          <Link
            {...commonProps}
            href={option.href}
            key={option.value}
            aria-current={value === option.value ? "page" : undefined}
          >
            {option.label}
          </Link>
        ) : (
          <button
            {...commonProps}
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => selectValue(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </>
  );

  return navigation
    ? <nav ref={capsuleRef} {...capsuleProps}>{capsuleContents}</nav>
    : <div ref={(element) => { capsuleRef.current = element; }} {...capsuleProps} role="group">{capsuleContents}</div>;
}
