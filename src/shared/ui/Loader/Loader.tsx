import s from './Loader.module.scss';

interface LoaderProps {
    className?: string;
}

export default function Loader({ className = '' }: LoaderProps) {
    return <div className={`${s.Loader} ${className}`} />;
}
